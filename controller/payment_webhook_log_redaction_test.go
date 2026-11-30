package controller

import (
	"bytes"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/QuantumNous/new-api/common"
	"github.com/QuantumNous/new-api/setting"
	"github.com/QuantumNous/new-api/setting/operation_setting"
	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	waffo "github.com/waffo-com/waffo-go"
)

func capturePaymentLogs(t *testing.T) *bytes.Buffer {
	t.Helper()
	var captured bytes.Buffer
	common.LogWriterMu.Lock()
	originalWriter := gin.DefaultWriter
	originalErrorWriter := gin.DefaultErrorWriter
	gin.DefaultWriter = &captured
	gin.DefaultErrorWriter = &captured
	common.LogWriterMu.Unlock()
	t.Cleanup(func() {
		common.LogWriterMu.Lock()
		gin.DefaultWriter = originalWriter
		gin.DefaultErrorWriter = originalErrorWriter
		common.LogWriterMu.Unlock()
	})
	return &captured
}

func TestStripeWebhookDoesNotLogSignatureOrBody(t *testing.T) {
	confirmPaymentComplianceForTest(t)
	originalAPISecret := setting.StripeApiSecret
	originalWebhookSecret := setting.StripeWebhookSecret
	originalPriceID := setting.StripePriceId
	t.Cleanup(func() {
		setting.StripeApiSecret = originalAPISecret
		setting.StripeWebhookSecret = originalWebhookSecret
		setting.StripePriceId = originalPriceID
	})
	setting.StripeApiSecret = "sk_test_123"
	setting.StripeWebhookSecret = "whsec_test"
	setting.StripePriceId = "price_123"

	captured := capturePaymentLogs(t)
	const bodySentinel = "stripe-body-secret"
	const signatureSentinel = "stripe-signature-secret"
	recorder := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(recorder)
	c.Request = httptest.NewRequest(
		http.MethodPost,
		"/api/stripe/webhook",
		strings.NewReader(`{"sensitive":"`+bodySentinel+`"}`),
	)
	c.Request.Header.Set("Stripe-Signature", signatureSentinel)

	StripeWebhook(c)

	require.Equal(t, http.StatusBadRequest, recorder.Code)
	logs := captured.String()
	assert.NotContains(t, logs, bodySentinel)
	assert.NotContains(t, logs, signatureSentinel)
	assert.Contains(t, logs, "body_bytes=")
	assert.Contains(t, logs, "signature_present=true")
}

func TestCreemWebhookDoesNotLogSignatureOrBody(t *testing.T) {
	confirmPaymentComplianceForTest(t)
	originalAPIKey := setting.CreemApiKey
	originalProducts := setting.CreemProducts
	originalWebhookSecret := setting.CreemWebhookSecret
	t.Cleanup(func() {
		setting.CreemApiKey = originalAPIKey
		setting.CreemProducts = originalProducts
		setting.CreemWebhookSecret = originalWebhookSecret
	})
	setting.CreemApiKey = "creem_api_key"
	setting.CreemProducts = `[{"productId":"prod_123"}]`
	setting.CreemWebhookSecret = "creem_secret"

	captured := capturePaymentLogs(t)
	const bodySentinel = "creem-body-secret"
	const signatureSentinel = "creem-signature-secret"
	recorder := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(recorder)
	c.Request = httptest.NewRequest(
		http.MethodPost,
		"/api/creem/webhook",
		strings.NewReader(`{"sensitive":"`+bodySentinel+`"}`),
	)
	c.Request.Header.Set(CreemSignatureHeader, signatureSentinel)

	CreemWebhook(c)

	require.Equal(t, http.StatusUnauthorized, recorder.Code)
	logs := captured.String()
	assert.NotContains(t, logs, bodySentinel)
	assert.NotContains(t, logs, signatureSentinel)
	assert.Contains(t, logs, "body_bytes=")
	assert.Contains(t, logs, "signature_present=true")
}

func TestCreemWebhookRejectsMissingSecretEvenInTestMode(t *testing.T) {
	originalSecret := setting.CreemWebhookSecret
	originalTestMode := setting.CreemTestMode
	t.Cleanup(func() {
		setting.CreemWebhookSecret = originalSecret
		setting.CreemTestMode = originalTestMode
	})
	setting.CreemWebhookSecret = ""
	setting.CreemTestMode = true

	require.False(t, verifyCreemSignature(`{"sensitive":"creem-body-secret"}`, "creem-signature-secret", ""))
}

func TestWaffoWebhookDoesNotLogSignatureOrBody(t *testing.T) {
	confirmPaymentComplianceForTest(t)
	keyPair, err := waffo.GenerateKeyPair()
	require.NoError(t, err)

	originalEnabled := setting.WaffoEnabled
	originalSandbox := setting.WaffoSandbox
	originalAPIKey := setting.WaffoSandboxApiKey
	originalPrivateKey := setting.WaffoSandboxPrivateKey
	originalPublicCert := setting.WaffoSandboxPublicCert
	t.Cleanup(func() {
		setting.WaffoEnabled = originalEnabled
		setting.WaffoSandbox = originalSandbox
		setting.WaffoSandboxApiKey = originalAPIKey
		setting.WaffoSandboxPrivateKey = originalPrivateKey
		setting.WaffoSandboxPublicCert = originalPublicCert
	})
	setting.WaffoEnabled = true
	setting.WaffoSandbox = true
	setting.WaffoSandboxApiKey = "waffo-api-key"
	setting.WaffoSandboxPrivateKey = keyPair.PrivateKey
	setting.WaffoSandboxPublicCert = keyPair.PublicKey

	captured := capturePaymentLogs(t)
	const bodySentinel = "waffo-legacy-body-secret"
	const signatureSentinel = "waffo-legacy-signature-secret"
	recorder := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(recorder)
	c.Request = httptest.NewRequest(
		http.MethodPost,
		"/api/waffo/webhook",
		strings.NewReader(`{"sensitive":"`+bodySentinel+`"}`),
	)
	c.Request.Header.Set("X-SIGNATURE", signatureSentinel)

	WaffoWebhook(c)

	require.Equal(t, http.StatusBadRequest, recorder.Code)
	logs := captured.String()
	assert.NotContains(t, logs, bodySentinel)
	assert.NotContains(t, logs, signatureSentinel)
	assert.Contains(t, logs, "body_bytes=")
	assert.Contains(t, logs, "signature_present=true")
}

func TestEpayNotifyDoesNotLogSignatureOrParams(t *testing.T) {
	confirmPaymentComplianceForTest(t)
	originalPayAddress := operation_setting.PayAddress
	originalEpayID := operation_setting.EpayId
	originalEpayKey := operation_setting.EpayKey
	originalPayMethods := operation_setting.PayMethods
	t.Cleanup(func() {
		operation_setting.PayAddress = originalPayAddress
		operation_setting.EpayId = originalEpayID
		operation_setting.EpayKey = originalEpayKey
		operation_setting.PayMethods = originalPayMethods
	})
	operation_setting.PayAddress = "https://pay.example.com"
	operation_setting.EpayId = "epay_id"
	operation_setting.EpayKey = "epay_key"
	operation_setting.PayMethods = []map[string]string{{"type": "alipay"}}

	captured := capturePaymentLogs(t)
	const signatureSentinel = "epay-sign-secret"
	recorder := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(recorder)
	c.Request = httptest.NewRequest(
		http.MethodGet,
		"/api/user/epay/notify?sign="+signatureSentinel+"&out_trade_no=order-1&trade_status=TRADE_SUCCESS",
		nil,
	)

	EpayNotify(c)

	logs := captured.String()
	assert.NotContains(t, logs, signatureSentinel)
	assert.NotContains(t, logs, "params=")
	assert.Contains(t, logs, "param_count=")
	assert.Contains(t, logs, "signature_present=true")
}

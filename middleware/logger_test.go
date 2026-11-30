package middleware

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
)

func TestAccessLogOmitsQueryString(t *testing.T) {
	gin.SetMode(gin.TestMode)
	var captured strings.Builder
	original := gin.DefaultWriter
	gin.DefaultWriter = &captured
	t.Cleanup(func() { gin.DefaultWriter = original })

	router := gin.New()
	SetUpLogger(router)
	router.GET("/api/user/epay/notify", func(c *gin.Context) {
		c.String(http.StatusOK, "ok")
	})

	req := httptest.NewRequest(http.MethodGet, "/api/user/epay/notify?sign=epay-sign-secret", nil)
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)

	require.Equal(t, http.StatusOK, rec.Code)
	require.NotContains(t, captured.String(), "epay-sign-secret")
	require.Contains(t, captured.String(), "/api/user/epay/notify")
}

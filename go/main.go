package main

import (
	"context"
	"fmt"
	"log"
	"os"
	"time"

	"github.com/open-feature/go-sdk-contrib/providers/ofrep"
	"github.com/open-feature/go-sdk/openfeature"
)

func main() {
	base, key := os.Getenv("FLAGS_URL"), os.Getenv("FLAGS_API_KEY")
	if base == "" || key == "" {
		log.Fatal("Set FLAGS_URL and FLAGS_API_KEY")
	}

	provider := ofrep.NewProvider(base, ofrep.WithBearerToken(key), ofrep.WithTimeout(1500*time.Millisecond))
	if err := openfeature.SetProviderAndWait(provider); err != nil {
		log.Fatal(err)
	}
	defer openfeature.Shutdown()

	visitor := openfeature.NewEvaluationContext("device-1", nil)
	result, err := openfeature.NewClient("checkout").BooleanValueDetails(context.Background(), "new_checkout", false, visitor)
	if err != nil {
		log.Fatalf("Using standard checkout after a failed read: %v", err)
	}
	fmt.Println("new_checkout", result.Value, result.Reason)
}

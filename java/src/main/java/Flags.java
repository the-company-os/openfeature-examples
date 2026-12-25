import com.google.common.collect.ImmutableList;
import com.google.common.collect.ImmutableMap;
import dev.openfeature.contrib.providers.ofrep.OfrepProvider;
import dev.openfeature.contrib.providers.ofrep.OfrepProviderOptions;
import dev.openfeature.sdk.MutableContext;
import dev.openfeature.sdk.OpenFeatureAPI;
import java.time.Duration;

public class Flags {
    public static void main(String[] args) throws Exception {
        String url = System.getenv("FLAGS_URL");
        String key = System.getenv("FLAGS_API_KEY");
        if (url == null || url.isBlank() || key == null || key.isBlank()) {
            throw new IllegalStateException("Set FLAGS_URL and FLAGS_API_KEY");
        }

        var options = OfrepProviderOptions.builder()
            .baseUrl(url)
            .connectTimeout(Duration.ofMillis(1500))
            .requestTimeout(Duration.ofMillis(1500))
            .headers(ImmutableMap.of("Authorization", ImmutableList.of("Bearer " + key)))
            .build();

        var api = OpenFeatureAPI.getInstance();
        try {
            api.setProviderAndWait(OfrepProvider.constructProvider(options));
            var visitor = new MutableContext("device-1");
            var result = api.getClient().getBooleanDetails("new_checkout", false, visitor);
            var status = result.getErrorCode() == null ? result.getReason() : result.getErrorCode().name();
            System.out.println("new_checkout " + result.getValue() + " " + status);
        } finally {
            api.shutdown();
        }
    }
}

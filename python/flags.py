import os

from openfeature import api
from openfeature.contrib.provider.ofrep import OFREPProvider
from openfeature.evaluation_context import EvaluationContext

key = os.environ["FLAGS_API_KEY"]
provider = OFREPProvider(
    os.environ["FLAGS_URL"],
    headers_factory=lambda: {"Authorization": f"Bearer {key}"},
    timeout=1.5,
)

try:
    api.set_provider_and_wait(provider)
    context = EvaluationContext(targeting_key="device-1")
    result = api.get_client().get_boolean_details("new_checkout", False, context)
    print("new_checkout", result.value, result.error_code or result.reason)
    if result.error_code:
        raise SystemExit(1)
finally:
    api.shutdown()

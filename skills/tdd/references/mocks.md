# When to Mock

Mock at **system boundaries** only:

- External APIs (payment, email, etc.)
- Databases (sometimes - prefer test DB)
- Time/randomness
- File system (sometimes)

Don't mock:

- Your own classes/modules, except at system boundaries
- Internal collaborators

## Designing for Mockability

At system boundaries, design interfaces that are easy to mock:

**1. Use dependency injection**

Pass external dependencies in rather than creating them internally:

```python
# Easy to mock
def process_payment(order, payment_client):
    return payment_client.charge(order.total)


# Hard to mock
def process_payment(order):
    client = PaymentClient(os.environ["PAYMENT_API_KEY"])
    return client.charge(order.total)
```

**2. Prefer SDK-style interfaces over generic fetchers**

Create specific functions for each external operation instead of one generic function with conditional logic:

```python
# GOOD: Each method is independently mockable
class ShopAPI:
    def __init__(self, http_client: httpx.Client):
        self._http_client = http_client

    def get_user(self, user_id: str) -> User:
        response = self._http_client.get(f"/users/{user_id}")
        return User(**response.json())

    def get_orders(self, user_id: str) -> list[Order]:
        response = self._http_client.get(f"/users/{user_id}/orders")
        return [Order(**order) for order in response.json()]

    def create_order(self, order: NewOrder) -> Order:
        response = self._http_client.post("/orders", json=dataclasses.asdict(order))
        return Order(**response.json())


# BAD: Mocking requires conditional logic inside the mock
class ShopAPI:
    def __init__(self, http_client: httpx.Client):
        self._http_client = http_client

    def fetch(self, method: str, endpoint: str, **options: Any) -> Any:
        return self._http_client.request(method, endpoint, **options).json()
```

The SDK approach means:
- Each mock returns one specific shape
- No conditional logic in test setup
- Easier to see which endpoints a test exercises
- Type safety per endpoint
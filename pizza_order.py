"""Simple pizza ordering application."""

MENU = {
    "sizes": {
        "small": 8.99,
        "medium": 11.99,
        "large": 14.99,
    },
    "toppings": {
        "cheese": 0.00,
        "pepperoni": 1.50,
        "mushrooms": 1.00,
        "onions": 0.75,
        "bell peppers": 0.75,
        "olives": 1.00,
        "sausage": 1.50,
        "bacon": 1.75,
    },
}


def display_menu():
    print("\n=== Welcome to Pawan's Pizza! ===\n")
    print("Sizes:")
    for size, price in MENU["sizes"].items():
        print(f"  {size.capitalize():<10} ${price:.2f}")
    print("\nToppings:")
    for topping, price in MENU["toppings"].items():
        if price == 0.0:
            print(f"  {topping.capitalize():<16} (included)")
        else:
            print(f"  {topping.capitalize():<16} +${price:.2f}")


def calculate_total(size: str, toppings: list) -> float:
    """Calculate total price. Expects pre-validated size and toppings."""
    base_price = MENU["sizes"][size]
    topping_price = sum(MENU["toppings"][t] for t in toppings)
    return base_price + topping_price


def place_order(size: str, toppings: list) -> dict:
    """Place a pizza order and return the order summary."""
    size = size.lower()
    toppings = [t.lower() for t in toppings]

    if size not in MENU["sizes"]:
        raise ValueError(f"Invalid size '{size}'. Choose from: {', '.join(MENU['sizes'])}")

    invalid = [t for t in toppings if t not in MENU["toppings"]]
    if invalid:
        raise ValueError(f"Invalid topping(s): {', '.join(invalid)}")

    if not toppings:
        toppings = ["cheese"]

    total = calculate_total(size, toppings)
    order = {
        "size": size,
        "toppings": toppings,
        "total": round(total, 2),
    }
    return order


def interactive_order():
    display_menu()

    size = input("\nChoose a size (small/medium/large): ").strip().lower()

    topping_input = input(
        "Choose toppings (comma-separated, e.g. 'pepperoni, mushrooms'): "
    ).strip()
    toppings = [t.strip().lower() for t in topping_input.split(",") if t.strip()]

    try:
        order = place_order(size, toppings)
    except ValueError as exc:
        print(f"\nError: {exc}")
        return

    print("\n=== Order Summary ===")
    print(f"  Size    : {order['size'].capitalize()}")
    print(f"  Toppings: {', '.join(t.capitalize() for t in order['toppings'])}")
    print(f"  Total   : ${order['total']:.2f}")
    print("\nYour pizza is on its way! 🍕")


if __name__ == "__main__":
    interactive_order()

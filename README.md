# pawan

## 🍕 Pizza Ordering

Order a pizza from the command line.

### Usage

```bash
python pizza_order.py
```

You will be prompted to choose a size and toppings. Example session:

```
=== Welcome to Pawan's Pizza! ===

Sizes:
  Small      $8.99
  Medium     $11.99
  Large      $14.99

Toppings:
  Cheese           (included)
  Pepperoni        +$1.50
  Mushrooms        +$1.00
  Onions           +$0.75
  Bell peppers     +$0.75
  Olives           +$1.00
  Sausage          +$1.50
  Bacon            +$1.75

Choose a size (small/medium/large): large
Choose toppings (comma-separated, e.g. 'pepperoni, mushrooms'): pepperoni, mushrooms

=== Order Summary ===
  Size    : Large
  Toppings: Pepperoni, Mushrooms
  Total   : $17.49

Your pizza is on its way! 🍕
```

### Tests

```bash
python -m pytest test_pizza_order.py -v
```
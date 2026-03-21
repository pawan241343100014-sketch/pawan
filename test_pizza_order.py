"""Tests for the pizza ordering application."""

import pytest
from pizza_order import MENU, calculate_total, place_order


def test_calculate_total_small_no_extra_toppings():
    total = calculate_total("small", ["cheese"])
    assert total == MENU["sizes"]["small"]


def test_calculate_total_large_with_toppings():
    total = calculate_total("large", ["cheese", "pepperoni", "mushrooms"])
    expected = MENU["sizes"]["large"] + MENU["toppings"]["pepperoni"] + MENU["toppings"]["mushrooms"]
    assert total == pytest.approx(expected)


def test_place_order_valid():
    order = place_order("medium", ["pepperoni", "onions"])
    assert order["size"] == "medium"
    assert "pepperoni" in order["toppings"]
    assert "onions" in order["toppings"]
    assert order["total"] == pytest.approx(
        MENU["sizes"]["medium"] + MENU["toppings"]["pepperoni"] + MENU["toppings"]["onions"]
    )


def test_place_order_defaults_to_cheese_when_no_toppings():
    order = place_order("small", [])
    assert order["toppings"] == ["cheese"]


def test_place_order_invalid_size():
    with pytest.raises(ValueError, match="Invalid size"):
        place_order("extra-large", ["cheese"])


def test_place_order_invalid_topping():
    with pytest.raises(ValueError, match="Invalid topping"):
        place_order("large", ["pineapple"])


def test_place_order_case_insensitive():
    order = place_order("LARGE", ["Pepperoni", "MUSHROOMS"])
    assert order["size"] == "large"
    assert "pepperoni" in order["toppings"]
    assert "mushrooms" in order["toppings"]

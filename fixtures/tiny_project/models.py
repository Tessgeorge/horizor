from utils import add


class Calculator:
    def compute(self, a, b):
        return add(a, b)

    def total(self, items):
        return sum(items)

from models import Calculator
from utils import add, square


def run():
    calc = Calculator()
    print(calc.compute(1, 2))
    print(add(3, 4))
    print(square(5))


if __name__ == "__main__":
    run()

# Expected facts (written before the parser)

## Definitions
- utils: add (1), square (5), multiply (9)
- models: class Calculator (4), methods compute (5), total (8)
- main: run (5)

## Imports
- models: from utils import add (line 1)
- main: from models import Calculator (1); from utils import add, square (2)

## Calls (caller -> callee as written, line)
- utils.square -> multiply (6)
- models.Calculator.compute -> add (6)
- models.Calculator.total -> sum (9)
- main.run -> Calculator (6), calc.compute (7), add (8), square (9), print (7, 8, 9)
- main (module level) -> run (13)

## Syntax errors
- broken.py: error on line 1, must be reported

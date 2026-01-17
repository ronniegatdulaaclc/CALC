import { useState } from 'react';
import { Button } from './ui/button';

type Operation = '+' | '-' | '*' | '/' | null;

export function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousNumber, setPreviousNumber] = useState<number | null>(null);
  const [operation, setOperation] = useState<Operation>(null);
  const [waitingForNewNumber, setWaitingForNewNumber] = useState(false);

  const inputNumber = (num: string) => {
    if (waitingForNewNumber) {
      setDisplay(num);
      setWaitingForNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputOperation = (nextOperation: Operation) => {
    const inputValue = parseFloat(display);

    if (previousNumber === null) {
      setPreviousNumber(inputValue);
    } else if (operation) {
      const currentValue = previousNumber || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousNumber(newValue);
    }

    setWaitingForNewNumber(true);
    setOperation(nextOperation);
  };

  const calculate = (firstNumber: number, secondNumber: number, operation: Operation): number => {
    switch (operation) {
      case '+':
        return firstNumber + secondNumber;
      case '-':
        return firstNumber - secondNumber;
      case '*':
        return firstNumber * secondNumber;
      case '/':
        return firstNumber / secondNumber;
      default:
        return secondNumber;
    }
  };

  const performCalculation = () => {
    const inputValue = parseFloat(display);

    if (previousNumber !== null && operation) {
      const newValue = calculate(previousNumber, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousNumber(null);
      setOperation(null);
      setWaitingForNewNumber(true);
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousNumber(null);
    setOperation(null);
    setWaitingForNewNumber(false);
  };

  const clearEntry = () => {
    setDisplay('0');
    setWaitingForNewNumber(false);
  };

  const backspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const inputDecimal = () => {
    if (waitingForNewNumber) {
      setDisplay('0.');
      setWaitingForNewNumber(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  return (
    <div className="w-80 mx-auto bg-card border rounded-lg p-6 shadow-lg">
      <div className="mb-4">
        <div className="bg-muted p-4 rounded-lg">
          <div className="text-right text-3xl font-mono min-h-[48px] flex items-center justify-end break-all">
            {display}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {/* First Row */}
        <Button variant="outline" onClick={clear} className="col-span-2">
          Clear
        </Button>
        <Button variant="outline" onClick={clearEntry}>
          CE
        </Button>
        <Button variant="outline" onClick={backspace}>
          ⌫
        </Button>

        {/* Second Row */}
        <Button variant="outline" onClick={() => inputNumber('7')}>
          7
        </Button>
        <Button variant="outline" onClick={() => inputNumber('8')}>
          8
        </Button>
        <Button variant="outline" onClick={() => inputNumber('9')}>
          9
        </Button>
        <Button variant="secondary" onClick={() => inputOperation('/')}>
          ÷
        </Button>

        {/* Third Row */}
        <Button variant="outline" onClick={() => inputNumber('4')}>
          4
        </Button>
        <Button variant="outline" onClick={() => inputNumber('5')}>
          5
        </Button>
        <Button variant="outline" onClick={() => inputNumber('6')}>
          6
        </Button>
        <Button variant="secondary" onClick={() => inputOperation('*')}>
          ×
        </Button>

        {/* Fourth Row */}
        <Button variant="outline" onClick={() => inputNumber('1')}>
          1
        </Button>
        <Button variant="outline" onClick={() => inputNumber('2')}>
          2
        </Button>
        <Button variant="outline" onClick={() => inputNumber('3')}>
          3
        </Button>
        <Button variant="secondary" onClick={() => inputOperation('-')}>
          −
        </Button>

        {/* Fifth Row */}
        <Button variant="outline" onClick={() => inputNumber('0')} className="col-span-2">
          0
        </Button>
        <Button variant="outline" onClick={inputDecimal}>
          .
        </Button>
        <Button variant="secondary" onClick={() => inputOperation('+')}>
          +
        </Button>

        {/* Sixth Row */}
        <Button 
          variant="default" 
          onClick={performCalculation} 
          className="col-span-4 bg-primary hover:bg-primary/90"
        >
          =
        </Button>
      </div>
    </div>
  );
}
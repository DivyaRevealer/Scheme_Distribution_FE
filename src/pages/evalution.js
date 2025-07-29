import React, { useState } from 'react';

const LogicalOperationForm = () => {
  const [option1, setOption1] = useState('A');
  const [option2, setOption2] = useState('B');
  const [operator1, setOperator1] = useState('AND');
  const [operator2, setOperator2] = useState('OR');
  const [expression, setExpression] = useState('');

  const handleOptionChange = (e, setOption) => {
    setOption(e.target.value);
  };

  const handleOperatorChange = (e, setOperator) => {
    setOperator(e.target.value);
  };

  const evaluateExpression = () => {
    // Basic example, you may need to adjust based on your specific logic
    let result;
    if (operator1 === 'AND' && operator2 === 'OR') {
      result = `(${option1} ${operator1} ${option2}) ${operator2} ${option2}`;
    } else {
      result = `${option1} ${operator1} ${option2}`;
    }
    setExpression(result);
  };

  return (
    <div>
      <h2>Logical Operation Form</h2>
      <div>
        <label>
          Option 1:
          <select value={option1} onChange={(e) => handleOptionChange(e, setOption1)}>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>
        </label>
      </div>
      <div>
        <label>
          Operator 1:
          <select value={operator1} onChange={(e) => handleOperatorChange(e, setOperator1)}>
            <option value="AND">AND</option>
            <option value="OR">OR</option>
          </select>
        </label>
      </div>
      <div>
        <label>
          Option 2:
          <select value={option2} onChange={(e) => handleOptionChange(e, setOption2)}>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>
        </label>
      </div>
      <div>
        <label>
          Operator 2:
          <select value={operator2} onChange={(e) => handleOperatorChange(e, setOperator2)}>
            <option value="AND">AND</option>
            <option value="OR">OR</option>
          </select>
        </label>
      </div>
      <button onClick={evaluateExpression}>Evaluate</button>
      <div>
        <h3>Result:</h3>
        <p>{expression}</p>
      </div>
    </div>
  );
};

export default LogicalOperationForm;

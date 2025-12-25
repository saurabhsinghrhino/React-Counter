import { useState } from "react";

const CountBox = () => {
  const [num, setnum] = useState(0);

  function increaseNum() {
    setnum(num + 1);
  }
  function decreaseNum() {
    setnum(num - 1);
    if (num <= 0) {
      setnum(0);
    }
  }
  function reset() {
    setnum(0);
  }
  return (
    <div>
      <div className="box">
        <h1 className="num">{num}</h1>
        <div className="btns">
          <button className="one" onClick={decreaseNum}>
            −
          </button>
          <button className="two" onClick={reset}>
            ↺
          </button>
          <button className="three" onClick={increaseNum}>
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default CountBox;

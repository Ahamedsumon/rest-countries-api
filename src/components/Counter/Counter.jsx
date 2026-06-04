const Counter = ({ count, onclick }) => {
  return (
    <div>
      <button onClick={onclick}>Clicked {count} times</button>
    </div>
  );
};

export default Counter;

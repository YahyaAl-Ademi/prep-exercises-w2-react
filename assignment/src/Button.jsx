export default function Button({ onclick }) {
  return (
    <>
      <button
        style={{ fontSize: "22px", backgroundColor: "teal", color: "white" }}
        onClick={onclick}
      >
        Get Other Personal Info
      </button>
    </>
  );
}

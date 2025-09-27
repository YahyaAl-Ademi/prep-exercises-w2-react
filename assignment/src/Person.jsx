export default function Person({ person }) {
  if (person == null) {
    return null;
  }
  return (
    <>
      <div>
        <ul style={{ padding: "10px", margin: "30px" }}>
          <li style={{ width: "100%", margin: "10px", fontSize: "20px" }}>
            <strong> Email: </strong>
            {person.email}
          </li>
          <li style={{ width: "100%", margin: "10px", fontSize: "20px" }}>
            <strong>Name: </strong> {person.first}
          </li>
          <li style={{ width: "100%", margin: "10px", fontSize: "20px" }}>
            <strong>Last Name: </strong> {person.last}
          </li>
          <li style={{ width: "100%", margin: "10px", fontSize: "20px" }}>
            <strong>Phone: </strong> {person.phone}
          </li>
        </ul>
      </div>
    </>
  );
}

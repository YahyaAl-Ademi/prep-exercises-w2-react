import Person from "./Person";
import Button from "./Button";
import { useState, useEffect } from "react";
export default function PersonController() {
  const [person, setPerson] = useState(null);
  const [loadind, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function getPerson() {
    try {
      setLoading(true);
      const response = await fetch("https://www.randomuser.me/api?results=1");
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      const user = data.results[0]
        const { first, last } = user.name;
        const { email,  phone} = user;
        const simplifiedUser=  { first, last, email, phone };
      setPerson(simplifiedUser);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    getPerson();
  }, []);

  if (loadind) return <p>Loading....</p>;
  if (error)
    return <p style={{ color: "red", fontSize: "20px" }}>Error: {error}</p>;
  return (
    <div>
      <Person person={person} />
      <Button onclick={getPerson} />
    </div>
  );
}

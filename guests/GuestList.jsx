import { getGuests } from "../api/guests";

export default function GuestList() {
  useEffect(() => {
    const syncGuests = async () => {
      const data = await getGuest(id);
    };
  });

  return (
    <>
      <h1>Guest List</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>guest name</td>
            <td>guest email</td>
            <td>guest phone</td>
          </tr>
        </tbody>
      </table>
      <p>Select a guest to see more details</p>
    </>
  );
}

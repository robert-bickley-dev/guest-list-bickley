import { useState } from "react";
//imports for guest list and guest details
import GuestList from "./guests/GuestList";
import GuestDetails from "./guests/GuestDetails";

export default function App() {
  const [guestId, setGuestId] = useState(null);
  return (
  <main>
    {//guest list} OR(ternary based on guest details state variable) {//guest details}
  </main>);
}

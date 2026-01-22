import BookSetForm from "./components/BookSetForm";
import BookSetList from "./components/BookSetList";

export default function App() {
  return (
    <>
      <BookSetForm onSuccess={() => window.location.reload()} />
      <hr />
      <BookSetList />
    </>
  );
}

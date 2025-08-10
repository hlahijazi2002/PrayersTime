import "./App.css";
import Content from "./components/Content";
import Container from "@mui/material/Container";

function App() {
  return (
    <>
      <div
        style={{ display: "flex", justifyContent: "center", width: "100vw" }}
      >
        <Container maxWidth="lg">
          <Content />
        </Container>
      </div>
    </>
  );
}

export default App;

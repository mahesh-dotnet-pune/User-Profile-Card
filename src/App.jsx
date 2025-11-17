import Header from "./components/Header";
import Footer from "./components/Footer";
import UserProfileCard from "./components/UserProfileCard";
import "./App.css";

export default function App() {
  return (
    <div className="app-container">
      <Header />

      <main>
        <UserProfileCard
          name="Mahesh Pathade"
          role="Software Developer"
          image="https://via.placeholder.com/120"
        />
      </main>

      <Footer />
    </div>
  );
}

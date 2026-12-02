import { Component } from "react";

class GreetingBanner extends Component {
  render() {
    return (
      <div className="greeting-banner">
        <p className="greeting-text">Halo, peserta!</p>
        <span className="greeting-sub">Selamat datang di sesi pendampingan belajar.</span>
      </div>
    );
  }
}

export default GreetingBanner;
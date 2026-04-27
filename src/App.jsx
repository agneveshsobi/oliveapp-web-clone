import { useState } from "react"
import "./App.css"
import { Heart, Send  } from "lucide-react"
import crackerImg from "./cus.png"

function App() {
  const [dropdown, setDropdown] = useState(false)

  return (
    <div className="page">

      <nav className="navbar">

        <h1 className="logo">Olive</h1>

        <ul className="nav-links">
          <li className="dropdown">
            <button onClick={() => setDropdown(!dropdown)}>
              Solutions ▾
            </button>
            {dropdown && (
              <div className="dropdown-menu">
                <p>For Families</p>
                <p>For Restaurants</p>
                <p>For Brands</p>
              </div>
            )}
          </li>
          <li>Features</li>
          <li>Pricing</li>
          <li>Blog</li>
          <li>Restaurants</li>
          <li>Food</li>
        </ul>

        <div className="nav-right">
          <p className="signIn">Sign in</p>
          <button className="get-btn">Get Olive</button>
        </div>

      </nav>

      <div className="main-area">

        <p className="small-text">Trusted by thousands of healthy families</p>

        <h1 className="headline">
          The Safest Way to <br></br> Shop for Groceries
        </h1>

        <p className="subtext">
          Use the Olive Food Scanner App to Instantly Eliminate <br />
          Harmful Ingredients from Your Family's Diet and Get <br />
          Expert-Backed Food Insights
        </p>

        <div className="buttons">
          <button className="download-btn">Download for iOS</button>
          <button className="community-btn">Join the Olive Community</button>
        </div>

      </div>



      <div className="phone-img">
  <div className="phone-frame">

     <div className="notch"></div>

<div className="inner-card">
  <div className="inner-notch"></div>
    <div className="product-top">
<img src={crackerImg} className="product-image" alt="product" />  <div>
    <p className="product-name">Fig and Olive Crackers,Fig and Olive</p>
    <p className="product-brand">Lesley Stowe</p>
  </div>
</div>

    <div className="score-row">
  <p className="score">46/100</p>
  <div className="icons">
    <Heart size={18} />
    <Send  size={18} />
  </div>
</div>

    <div className="oliver-box">
    <p className="oliver-text">Oliver Says:<br></br>"This product's low score mainly comes from the processed sugars like honey and brown sugar,which can impact your family's health. Additionally, there are several additives that aren't ideal for your goal of avoiding processed foods, making this a choice to consider more carefully. "</p>
    </div>
    </div>

  </div>
</div>

    </div>
  )
}

export default App
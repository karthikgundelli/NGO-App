import React from 'react';
import './style.css';

const Cards = () => {
  return (
    <div className="cards">
      <div className="card">
        <img src="https://tse3.mm.bing.net/th/id/OIP.FH0PSFan9rj_z8qN4rWmaQHaFj?pid=Api&P=0&h=180" alt="Emergencies" />
        <div className="card-body">
          <h5 className="card-title">Emergencies</h5>
          <p className="card-text">Helping people in emergencies like floods, earthquakes, and accidents.</p>
          <a href="#">Learn More</a>
          <button>Donate</button>
        </div>
      </div>

      <div className="card">
        <img src="https://tse1.mm.bing.net/th/id/OIP.fa57sVGE4BYxWYyN50okXwHaE8?pid=Api&P=0&h=180" alt="Free Shelter" />
        <div className="card-body">
          <h5 className="card-title">Free Shelter</h5>
          <p className="card-text">We provide safe shelters for those who have lost their homes.</p>
          <a href="#">Learn More</a>
          <button>Donate</button>
        </div>
      </div>

      <div className="card">
        <img src="https://tse2.mm.bing.net/th/id/OIP.a8ZwdBI5MOCAdMgyUDWoogHaEk?pid=Api&P=0&h=180" alt="Free Food" />
        <div className="card-body">
          <h5 className="card-title">Free Food</h5>
          <p className="card-text">Providing healthy meals to those in need across the country.</p>
          <a href="#">Learn More</a>
          <button>Donate</button>
        </div>
      </div>

      <div className="card">
        <img src="https://www.newssamachar.com/wp-content/uploads/2019/11/shutterstock-1244852419.jpg" alt="Education" />
        <div className="card-body">
          <h5 className="card-title">Education</h5>
          <p className="card-text">We help underprivileged children access basic education.</p>
          <a href="#">Learn More</a>
          <button>Donate</button>
        </div>
      </div>
    </div>
  );
};

export default Cards;

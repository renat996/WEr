import React from "react";
import "./ViewUsers.css";

const users = [
  { id: 1, name: "Alice Johnson", age: 28, city: "New York", profession: "Designer", img: "https://i.pravatar.cc/150?img=1" },
  { id: 2, name: "Bob Smith", age: 34, city: "Los Angeles", profession: "Developer", img: "https://i.pravatar.cc/150?img=2" },
  { id: 3, name: "Carol White", age: 25, city: "Chicago", profession: "Manager", img: "https://i.pravatar.cc/150?img=3" },
  { id: 4, name: "David Brown", age: 41, city: "Houston", profession: "Architect", img: "https://i.pravatar.cc/150?img=4" },
  { id: 5, name: "Eva Green", age: 30, city: "Phoenix", profession: "Analyst", img: "https://i.pravatar.cc/150?img=5" },
  { id: 6, name: "Frank Lee", age: 27, city: "Philadelphia", profession: "Engineer", img: "https://i.pravatar.cc/150?img=6" },
  { id: 7, name: "Grace Kim", age: 33, city: "San Antonio", profession: "Doctor", img: "https://i.pravatar.cc/150?img=7" },
  { id: 8, name: "Henry Davis", age: 45, city: "San Diego", profession: "Lawyer", img: "https://i.pravatar.cc/150?img=8" },
  { id: 9, name: "Isla Martinez", age: 29, city: "Dallas", profession: "Teacher", img: "https://i.pravatar.cc/150?img=9" },
  { id: 10, name: "Jake Wilson", age: 38, city: "San Jose", profession: "Chef", img: "https://i.pravatar.cc/150?img=10" },
  { id: 11, name: "Karen Taylor", age: 26, city: "Austin", profession: "Writer", img: "https://i.pravatar.cc/150?img=11" },
  { id: 12, name: "Liam Anderson", age: 31, city: "Jacksonville", profession: "Artist", img: "https://i.pravatar.cc/150?img=12" },
  { id: 13, name: "Mia Thomas", age: 22, city: "Columbus", profession: "Student", img: "https://i.pravatar.cc/150?img=13" },
  { id: 14, name: "Noah Jackson", age: 36, city: "Charlotte", profession: "Pilot", img: "https://i.pravatar.cc/150?img=14" },
  { id: 15, name: "Olivia Harris", age: 42, city: "Indianapolis", profession: "Nurse", img: "https://i.pravatar.cc/150?img=15" },
  { id: 16, name: "Peter Clark", age: 28, city: "Seattle", profession: "Physicist", img: "https://i.pravatar.cc/150?img=16" },
  { id: 17, name: "Quinn Lewis", age: 35, city: "Denver", profession: "Consultant", img: "https://i.pravatar.cc/150?img=17" },
  { id: 18, name: "Rachel Robinson", age: 24, city: "Nashville", profession: "Musician", img: "https://i.pravatar.cc/150?img=18" },
  { id: 19, name: "Sam Walker", age: 39, city: "Baltimore", profession: "Accountant", img: "https://i.pravatar.cc/150?img=19" },
  { id: 20, name: "Tina Hall", age: 32, city: "Portland", profession: "Photographer", img: "https://i.pravatar.cc/150?img=20" },
];

const ViewUsers = () => {
  const handleCardClick = (user) => {
    console.log(user);
  };

  return (
    <div className="view-users">
      <h2 className="view-users__title">Users</h2>
      <div className="view-users__grid">
        {users.map((user, index) => {
          const isPremium = index < 10;
          return (
            <div
              key={user.id}
              className={`user-card ${isPremium ? "user-card--premium" : ""}`}
              onClick={() => handleCardClick(user)}
            >
              {isPremium && (
                <span className="user-card__badge">Премиум</span>
              )}
              <img
                className="user-card__avatar"
                src={user.img}
                alt={user.name}
              />
              <h3 className="user-card__name">{user.name}</h3>
              <p className="user-card__profession">{user.profession}</p>
              <p className="user-card__meta">
                {user.age} лет · {user.city}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ViewUsers;

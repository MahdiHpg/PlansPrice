import React from "react";

const Card = ({ data, planChooseHandle, setPlanClicked, planClicked }) => {
  return data.map((plan, index) => (
    <div className="card" key={index}>
      <div className="cardBody">
        <h3>{plan.monthCount}</h3>

        <h1 className="planType">{plan.price}</h1>
        <h1 className="planType">تومان</h1>

        <p>
          <small>{plan.type}</small>
        </p>

        <p>{plan.service}</p>
        <p>{plan.tools}</p>
        <p>{plan.coach}</p>

        <button
          onClick={() => {
            planChooseHandle(plan.id), setPlanClicked(true);
          }}
          disabled={planClicked === true}
        >
          هم‌اکنون ثبت‌نام کنید
        </button>
      </div>
    </div>
  ));
};

export default Card;

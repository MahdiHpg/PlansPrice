import { useEffect, useState } from "react";
import "./App.css";
import Card from "./components/Card";
import myData from "./assets/data.json";
import { SuccessToast } from "./common/toast";

function App() {
  const [data, setData] = useState(myData.plans);
  const [planClicked, setPlanClicked] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setPlanClicked(false);
    }, 3000);
  }, [planClicked]);

  const planChooseHandle = (planID) => {
    let planSelected = data.filter((plan) => plan.id === planID);
    // console.log(planSelected);

    let toastText = `طرح ${planSelected[0].monthCount} برای شما فعال شد😘✌️`;

    SuccessToast(toastText);
  };

  return (
    <div className="container">
      <h2>طرح موردنظر خود را انتخاب کنید</h2>

      <div className="cardParent">
        {data.length > 0 && (
          <Card
            data={data}
            planChooseHandle={planChooseHandle}
            setPlanClicked={setPlanClicked}
            planClicked={planClicked}
          />
        )}
      </div>
    </div>
  );
}

export default App;

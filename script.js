async function loadData() {
  try {
    const res = await fetch("http://localhost:3000/api/water-quality");
    const data = await res.json();

    document.getElementById("ph").innerText = data.pH;
    document.getElementById("turbidity").innerText = data.turbidity;
    document.getElementById("oxygen").innerText = data.dissolvedOxygen;
    document.getElementById("status").innerText = data.status;

  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
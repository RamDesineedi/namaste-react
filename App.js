const parent = React.createElement("h1", {id: "heading"}, [React.createElement("h2", {id: "heading2"}, "Namaste React"), React.createElement("h3", {id: "heading3"}, "Namaste React")]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);   
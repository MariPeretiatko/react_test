export default function WayToTeach({ title, description }) {
  return (
    <li>
      <p>
        <strong>{title}</strong>
        {description}
      </p>
    </li>
  );
}

// function WayToTeach(props) {
//   console.log(props);
//   return (
//     <li>
//       <p>
//         <strong>{props.title}</strong>
//         {props.description}
//       </p>
//     </li>
//   );
// }

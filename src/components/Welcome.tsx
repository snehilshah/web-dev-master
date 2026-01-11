export function Welcome(props) {
  console.log(props);
  return (
    <div>
      <h1>
        Hello World, {props.name} also known as {props.alias}
      </h1>
    </div>
  );
}

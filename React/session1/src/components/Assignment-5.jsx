import { useState,useEffect } from "react";
function Assignment5(){
    const [width, setWidth]=useState(window.innerWidth);
    
    useEffect(()=>{
        const handleResize = () => setWidth(window.innerWidth);
        window.addEventListener("resize",handleResize);
        return()=>{
            window.removeEventListener("resize",handleResize);
        }
    },[])
    return (
      <>
        <h2>Question</h2>
        <h3>5. Class → function</h3>

        <p>
          Below is a working class component in the <strong>classic</strong>{" "}
          style:
          <code>constructor(props)</code>, <code>super(props)</code>,
          <code>this.state</code> in the constructor, and a bound method for the
          event handler. You’ll see this pattern in older codebases. Add it to
          your sandbox, run it, then{" "}
          <strong>rewrite it as a function component</strong> using
          <code>useState</code> and <code>useEffect</code> (with cleanup where
          needed).
        </p>

        <p>
          <strong>
            Working class component (copy this into your sandbox first):
          </strong>
        </p>

        <pre>
          <code>
            {`class WindowWidth extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      width: typeof window !== "undefined" ? window.innerWidth : 0
    };
    this.handleResize = this.handleResize.bind(this);
  }

  handleResize() {
    this.setState({ width: window.innerWidth });
  }

  componentDidMount() {
    window.addEventListener("resize", this.handleResize);
  }

  componentWillUnmount() {
    window.removeEventListener("resize", this.handleResize);
  }

  render() {
    return (
      <div>
        <p>Window width: <strong>{this.state.width}px</strong></p>
        <small>Resize the window to see it update. Unmount to remove the listener.</small>
      </div>
    );
  }
}`}
          </code>
        </pre>

        <p>
          <strong>Your task:</strong> Rewrite <code>WindowWidth</code> as a
          function component using <code>useState</code> for <code>width</code>{" "}
          and
          <code>useEffect</code> to add the <code>resize</code> listener in the
          effect and remove it in the cleanup (return a function from{" "}
          <code>useEffect</code>
          that calls <code>removeEventListener</code>). Use the same UI so
          behavior stays the same.
        </p>

        <h2>Implementation</h2>
        <h3>Size of window {width}</h3>
      </>
    );

}
export default Assignment5;
import Typewriter from "typewriter-effect";

function Type() {
  return (

    <div className="text-purple-500">
      <Typewriter
        options={{
          strings: [
            "Front-End Developer",
            "backend Developer",      
            "Tech Enthusiast",
            "Freelancer",

          ],
          autoStart: true,
          loop: true,
          deleteSpeed: 30,
        }}
      />
    </div>


  );
}

export default Type;
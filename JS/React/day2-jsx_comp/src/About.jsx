const About = ({ name, children }) => {
  console.log(name, children);

  return (
    <nav>
      <h2>I am {name}</h2>
      {children}
    </nav>
  );
};

export default About;

const SectionHeading = ({ title_1, title_2, description }) => {
  return (
    <div className="text-center mb-16">
      <h2 data-aos="fade-up" className="text-3xl md:text-4xl font-bold mb-4">
        {title_1}
        <span className="text-purple-700"> {title_2}</span>
      </h2>
      <p
        data-aos="fade-up"
        data-aos-delay="200"
        className="text-muted-foreground max-w-2xl mx-auto"
      >
        {description}
      </p>
    </div>
  );
};

export default SectionHeading;

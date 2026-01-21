export function About() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl mb-6">Our Design Philosophy</h2>
          <p className="text-lg mb-6 text-gray-700">
            We believe that fashion is more than just clothing—it's a form of self-expression, 
            an art form that reflects individuality and creativity.
          </p>
          <p className="text-lg mb-6 text-gray-700">
            Our design process combines traditional craftsmanship with modern innovation, 
            ensuring every piece tells a unique story while maintaining the highest quality standards.
          </p>
          <div className="grid grid-cols-3 gap-6 mt-8">
            <div>
              <div className="text-3xl mb-2">12+</div>
              <div className="text-sm text-gray-600">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl mb-2">500+</div>
              <div className="text-sm text-gray-600">Unique Designs</div>
            </div>
            <div>
              <div className="text-3xl mb-2">50K+</div>
              <div className="text-sm text-gray-600">Happy Clients</div>
            </div>
          </div>
        </div>
        <div className="relative h-96 md:h-full min-h-[400px]">
          <img 
            src="https://images.unsplash.com/photo-1645055752527-873bf0d6c593?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZGVzaWduZXIlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzY4OTA3NjMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Design workspace"
            className="w-full h-full object-cover rounded-lg shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}

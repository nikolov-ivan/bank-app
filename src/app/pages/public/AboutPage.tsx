export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12" data-testid="about-page">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl mb-6" data-testid="about-title">
          About DemoBank
        </h1>

        <div className="prose max-w-none">
          <section className="mb-8" data-testid="about-intro">
            <p className="text-lg text-gray-700 mb-4">
              DemoBank is a fictional banking platform created specifically for QA automation testing and educational purposes.
              This application demonstrates a complete online banking experience with realistic features and workflows.
            </p>
            <p className="text-lg text-gray-700">
              Our mission is to provide testers and developers with a comprehensive platform to practice and validate
              automated testing frameworks including Selenium, Playwright, and other browser automation tools.
            </p>
          </section>

          <section className="mb-8" data-testid="about-mission">
            <h2 className="text-2xl mb-4">Our Mission</h2>
            <p className="text-gray-700">
              To bridge the gap between theory and practice in software testing by providing a realistic,
              feature-rich application that simulates real-world banking scenarios while maintaining a safe,
              demo-only environment.
            </p>
          </section>

          <section className="mb-8" data-testid="about-values">
            <h2 className="text-2xl mb-4">Core Values</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Realistic user experiences for authentic testing scenarios</li>
              <li>Comprehensive UI coverage for automation practice</li>
              <li>Safe, fictional data for worry-free testing</li>
              <li>Accessibility and usability in design</li>
              <li>Continuous improvement and feature additions</li>
            </ul>
          </section>

          <section className="mb-8" data-testid="about-features">
            <h2 className="text-2xl mb-4">Key Features</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded">
                <h3 className="font-semibold mb-2">Multi-Page Application</h3>
                <p className="text-sm text-gray-700">Complete navigation flows and routing scenarios</p>
              </div>
              <div className="bg-blue-50 p-4 rounded">
                <h3 className="font-semibold mb-2">Form Interactions</h3>
                <p className="text-sm text-gray-700">Extensive validation and input scenarios</p>
              </div>
              <div className="bg-blue-50 p-4 rounded">
                <h3 className="font-semibold mb-2">Dynamic Content</h3>
                <p className="text-sm text-gray-700">Loading states, modals, and async operations</p>
              </div>
              <div className="bg-blue-50 p-4 rounded">
                <h3 className="font-semibold mb-2">Test-Friendly</h3>
                <p className="text-sm text-gray-700">Data-testid attributes on all key elements</p>
              </div>
            </div>
          </section>

          <section className="bg-yellow-50 border-l-4 border-yellow-400 p-4" data-testid="about-disclaimer">
            <h3 className="font-semibold mb-2">Important Disclaimer</h3>
            <p className="text-sm text-gray-700">
              This is a demonstration application for testing purposes only. All data, accounts, and transactions
              are fictional. This application does not provide real banking services and should not be used for
              actual financial transactions.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

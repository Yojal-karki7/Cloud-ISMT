import os from "os";
export const dynamic = "force-dynamic";
export const metadata = { title: "How this site is hosted" };

const resources = [
  ["Resource group", "ISMT-Cloud-RG", "Holds every resource so they can be managed and deleted together."],
  ["Virtual network", "ISMT-Vnet 10.0.0.0/16", "Four subnets: gateway, web, application and database."],
  ["Network security group", "ISMT-NSG", "Allows inbound SSH (22), HTTP (80) and HTTPS (443) only."],
  ["Web server", "ISMT-WebServer", "Ubuntu 24.04 LTS running Nginx, Node.js, Next.js and PM2."],
  ["Load balancer", "ISMT-AppGateway", "Application Gateway (Standard V2) spreading requests across healthy backends."],
  ["Auto scaling", "ISMT-VMSS", "Scale set that adds or removes instances based on CPU load."],
  ["NAT gateway", "ISMT-NATGateway", "Outbound internet access for private subnets."],
];

export default function Cloud() {
  const host = os.hostname();
  const nepal = new Date().toLocaleString("en-GB", { timeZone: "Asia/Kathmandu", dateStyle: "medium", timeStyle: "medium" });
  return (
    <>
      <h1>How this site is hosted.</h1>
      <p>
        This site runs on Microsoft Azure in the Central India region, set up by
        Cloud Pulse Pvt Ltd for ISMT College using open-source software.
      </p>

      <section className="live" aria-labelledby="live">
        <h2 id="live">This page was served by</h2>
        <div className="host">{host}</div>
        <p>Server time (Nepal): {nepal}</p>
      </section>

      <h2>Request path</h2>
      <div className="flow" role="img" aria-label="Internet to Application Gateway to web subnet to application subnet to database subnet, with a NAT gateway for outbound traffic">
        <div className="node"><b>Internet</b>Visitors</div><span className="arrow">&rarr;</span>
        <div className="node"><b>Application Gateway</b>AppGW-Subnet</div><span className="arrow">&rarr;</span>
        <div className="node web"><b>Web subnet</b>VM and scale set</div><span className="arrow">&rarr;</span>
        <div className="node"><b>App subnet</b>Reserved</div><span className="arrow">&rarr;</span>
        <div className="node"><b>DB subnet</b>Reserved</div>
      </div>
      <p>The NAT gateway gives the web and application subnets outbound internet access without exposing them to inbound connections.</p>

      <h2>Azure resources</h2>
      <div className="tablewrap">
        <table>
          <thead><tr><th>Component</th><th>Name</th><th>Purpose</th></tr></thead>
          <tbody>
            {resources.map(([a, b, c]) => (<tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td></tr>))}
          </tbody>
        </table>
      </div>

      <h2>Open-source tools</h2>
      <p>Ubuntu, Git and GitHub, Node.js, Next.js, PM2, Nginx, and Certbot with Let&rsquo;s Encrypt.</p>
      <p className="note">Refresh this page several times through the load balancer. When more than one backend is serving the site, the server name above changes.</p>
    </>
  );
}

export default function AboutMe() {
  return (
    <section className="about-section" id="about-me" aria-labelledby="about-title">
      <div className="shell">
        <div className="section-head"><h2 id="about-title">About me</h2></div>
        <div className="about-layout">
          <div className="about-story">
            <p className="about-lead">I started my degree planning to be a programmer. What I kept coming back to was everything underneath the code: operating systems, networking, virtualization and hardware.</p>
            <p>Most of what I know about running systems comes from my home lab. When I hit software I haven’t used before, I read up on it and work at it until it runs.</p>
            <p>I’m also the IT guy for my family. My mom works from home, so her setup has to work. When my uncle had a Wi-Fi dead spot in his house, I found it and fixed it with an extender.</p>
            <p>At school I’ve designed networks segmented into VLANs in Cisco Packet Tracer. At home I’ve built PCs and worked with Raspberry Pis, switches, routers and cabling.</p>
            <p>Lately I’m most interested in how AI runs behind the scenes. Further out, I’d like to move toward security or systems architecture.</p>
          </div>
          <div className="facts">
            <div className="fact">
              <h3>Education</h3>
              <p><strong>Bachelor of Computer Science</strong><span>Conestoga College, finishing April 2027</span></p>
            </div>
            <div className="fact"><h3>Systems and networking</h3><p className="skills">Windows, Linux, Proxmox, TCP/IP, DNS, VPNs, VLANs</p></div>
            <div className="fact"><h3>Programming languages</h3><p className="skills">C, C++, C#, Python, Java, JavaScript</p></div>
            <div className="fact">
              <h3>Work</h3>
              <p><strong>Manager</strong><span>Canadian Tire, May 2024 – present</span></p>
              <p><strong>Supervisor</strong><span>Foodland, Sep 2021 – Aug 2023</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

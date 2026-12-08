import './assets/css/about.css';
import { Icon } from '@iconify/react';
import NinaImg from './assets/images/Nina.jfif';
import GilinaImg from './assets/images/Gilina.JPG';
import DanielImg from './assets/images/Daniel.jfif';
import MtendeImg from './assets/images/Mtende.jfif';
import AmandaImg from './assets/images/Amanda.jpg';

const About = () => {
  const team = [
    {
      name: 'Nina Siegel',
      src: NinaImg,
      email: 'siegel.nina.m@gmail.com',
      href: 'https://github.com/nmsiegel1',
    },
    {
      name: 'Gilina McBride',
      src: GilinaImg,
      email: 'gilinamcbride@gmail.com',
      href: 'https://github.com/gilinamcbride',
    },
    {
      name: 'Daniel Conlon',
      src: DanielImg,
      email: 'danielcconlon@gmail.com',
      href: 'https://github.com/DanielCConlon',
    },
    {
      name: 'Mtende Roll',
      src: MtendeImg,
      email: 'rollmtende@gmail.com',
      href: 'https://github.com/MtendeRoll',
    },
    {
      name: 'Amanda Klenk',
      src: AmandaImg,
      email: 'amandamklenk@gmail.com',
      href: 'https://github.com/amklenk',
    },
  ];

  return (
    <section className="team-main">
      <h1>
        Take your first Carbon <span>Footsteps</span> with us
      </h1>
      <div className="about-info">
        <div className="about-p">
          <div className="about-h3">
            Carbon Footsteppers believe that it is important for all of us to
            reduce our carbon footprints.
          </div>
          <p>
            We are a team of full-stack developers who were inspired to ask “how
            can we lower our carbon emissions?” We looked for carbon footprint
            calculators and intentional steps we could take to reduce our own
            footprints. We couldn’t find a tool that combined self-awareness and
            action in one place. We knew what an effective carbon footprint
            calculator needed to do, so we made it. The entire calculator and
            pledge workflow, each piece of the calculator, each graph, each
            pledge was designed and crafted by our team.
          </p>
          <div className="about-h3">
            We believe that individual positive change can go hand-in-hand with
            education.
          </div>
          <p>
            We know it can be tough to learn about your personal impact on
            climate change. With a little help you can take the first steps to
            reduce and offset your carbon emissions, and feel proud of your
            completed pledges.
          </p>
          <p>
            Please feel free to contact any member of the team if you have
            questions about Carbon Footsteps. You're also welcome to visit our
            individual GitHub repositories to see more of our work.
          </p>
        </div>
      </div>
      <div className="team-info">
        {team.map((teammate) => (
          <div className="team-container" key={teammate.name}>
            <h2>{teammate.name}</h2>
            <img
              src={teammate.src}
              alt={teammate.name}
              style={{ width: 200 }}
            ></img>
            <div className="links-row">
              <div className="links-col">
                <a href="mailto:{teammate.email}">
                  <h3>
                    <Icon icon="clarity:email-line" color="#243B4A" />
                  </h3>
                </a>
              </div>
              <div className="links-col">
                <a
                  href={teammate.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h4>
                    <Icon icon="akar-icons:github-fill" color="#243B4A" />
                  </h4>
                </a>
              </div>
            </div>
            <br />
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;

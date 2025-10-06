import React, { useState } from "react";
  import { Link } from "react-router-dom";
  import Model from "../Atoms/Model";
import useHover from "../Hooks/useHover";
import './homepage.css'
const Lyricssec = () => {
  const [openModal, setOpenModal] = useState(false);
  const [currentLyrics, setCurrentLyrics] = useState({});
  const lyricsList = [
    {
      id: 1,
      title: "Lyrics Title 1",
      artist: "Artist Name 1",
      description: " Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quibusdam quo quas architecto, cum sint corporis aperiam. Temporibus unde voluptatem aperiam cumque quis tempore ipsum molestias vero sunt fugiat quaerat exercitationem, suscipit, alias id minima possimus eos dicta blanditiis soluta ex molestiae. Est recusandae, at, ratione quas molestias corporis nulla sunt, dolorum voluptatibus sit ipsam accusantium quo? Cum laudantium tenetur tempore cumque totam delectus repellat eaque labore illo nam in voluptas ipsam corporis, animi perspiciatis dicta dolorum possimus tempora aspernatur sint eveniet nemo fuga hic? Sequi, accusamus deleniti? Sunt, doloremque fugiat aliquam sint illum fuga deleniti delectus iure. Veritatis, architecto nobis tempora odio et, enim alias nihil tenetur quo sint nesciunt non ad vero at labore, ipsam error fugiat. Repellendus ad commodi iure cum quis sint quam dolorum, animi, nisi, asperiores sed! Cupiditate ipsa quibusdam voluptatem fugit laborum ducimus voluptatum velit aliquid praesentium animi? Saepe praesentium, autem ea deleniti excepturi nostrum tempora quis tempore minus, laudantium iusto possimus inventore dicta ullam? Perspiciatis, non. Aut, impedit sapiente aspernatur dolorum assumenda placeat laboriosam fuga asperiores iste ab quaerat nobis accusantium libero quos. Nam, fuga. Possimus asperiores aliquid libero ipsum maxime deserunt assumenda laborum! Iure cupiditate eius, laborum possimus laudantium quaerat quisquam exercitationem architecto beatae, accusantium suscipit. Praesentium fuga tempora, iste vitae dolorem iure. Reiciendis ipsum, excepturi dolorum aperiam sed quasi doloremque assumenda, repellendus iste consequatur vero quam atque porro quaerat molestias exercitationem nobis facere eligendi alias perferendis quia provident corporis eaque neque. Vitae pariatur distinctio praesentium id rerum earum sunt, possimus ratione aliquam dolore, itaque, consequatur quae. Quam, atque. Officiis atque laborum sint laboriosam fugiat voluptatum maxime sapiente. Sunt, id quo in qui provident modi itaque ipsa maxime officia numquam ratione corrupti, aut porro ipsam sed rerum expedita nisi repudiandae assumenda facere neque laborum! Architecto ullam quam, error recusandae natus officia. Voluptatem, rerum. Eius doloribus nam, quasi possimus officia qui! Error sapiente atque asperiores recusandae nulla rem voluptatum. Voluptatum dignissimos commodi ducimus ipsam non hic asperiores, autem aspernatur temporibus iusto odit aperiam nobis sit neque veniam quas repellendus beatae quaerat? Ex vel nam odit voluptate aspernatur dolore natus veritatis, nemo deleniti, possimus officiis. Quaerat voluptatum quis accusamus sequi eaque earum exercitationem a corporis minus, optio non veritatis in facere doloremque fugiat! Perspiciatis consequatur eum error facilis officia in eveniet dolorem numquam dolorum laboriosam cum aliquid possimus repudiandae sequi ex nemo, quos id nulla architecto incidunt dicta dolores? Fugiat nihil odit quia quo quam. Sit, fugiat, rerum voluptatum velit numquam iste cumque dolorem unde, voluptatem recusandae amet nulla natus maxime magnam saepe. Aperiam aliquam, vitae quia nulla esse veritatis totam voluptatem quo, in, architecto ab? Commodi quidem cupiditate consequatur perspiciatis, iusto architecto tenetur mollitia ratione praesentium modi. Quod corrupti, eum quae quaerat est consequatur aliquam inventore fugiat quam saepe quos possimus nisi odit velit perferendis hic eaque, officia numquam autem officiis impedit. Quam minus vitae sint earum, ea sed. ",
    },
    {
      id: 2,
      title: "Lyrics Title 2",
      artist: "Artist Name 2",
      description: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, voluptatibus temporibus alias vero provident dolorum necessitatibus sapiente cupiditate dicta eligendi obcaecati minus nam assumenda eum esse sed. Ipsa, sit. Assumenda, aspernatur molestiae! Sequi ipsa animi perspiciatis quis eveniet amet minima dolore, nam vitae tempore non illum, ut sed nihil beatae laudantium officiis sit autem accusamus illo voluptas expedita. Sint ipsam expedita iure at animi tempore excepturi impedit quod, vero hic, provident, laborum eius nemo. Nisi corrupti dolore ex atque consequatur totam quibusdam officiis distinctio quas quaerat beatae quos dignissimos, amet sed, quisquam facilis ad quam accusamus nobis modi temporibus suscipit. Explicabo in rerum exercitationem eos obcaecati voluptas minus velit consequatur recusandae reprehenderit ullam, fuga id et, labore quibusdam suscipit illo fugit veniam, porro tempora est. Provident neque animi hic fugit ad numquam! Vitae voluptatum exercitationem quisquam error porro distinctio repudiandae, impedit facere quam quae explicabo! Impedit ad maiores autem odio sunt perferendis ullam, ipsam soluta, totam eum consectetur consequatur, molestias similique cum quia culpa! Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, voluptatibus temporibus alias vero provident dolorum necessitatibus sapiente cupiditate dicta eligendi obcaecati minus nam assumenda eum esse sed. Ipsa, sit. Assumenda, aspernatur molestiae! Sequi ipsa animi perspiciatis quis eveniet amet minima dolore, nam vitae tempore non illum, ut sed nihil beatae laudantium officiis sit autem accusamus illo voluptas expedita. Sint ipsam expedita iure at animi tempore excepturi impedit quod, vero hic, provident, laborum eius nemo. Nisi corrupti dolore ex atque consequatur totam quibusdam officiis distinctio quas quaerat beatae quos dignissimos, amet sed, quisquam facilis ad quam accusamus nobis modi temporibus suscipit. Explicabo in rerum exercitationem eos obcaecati voluptas minus velit consequatur recusandae reprehenderit ullam, fuga id et, labore quibusdam suscipit illo fugit veniam, porro tempora est. Provident neque animi hic fugit ad numquam! Vitae voluptatum exercitationem quisquam error porro distinctio repudiandae, impedit facere quam quae explicabo! Impedit ad maiores autem odio sunt perferendis ullam, ipsam soluta, totam eum consectetur consequatur, molestias similique cum quia culpa! ",
    },
    {
      id: 3,
      title: "Lyrics Title 3",
      artist: "Artist Name 3",
      description: " Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corrupti cumque a laboriosam, eveniet facilis ipsam aperiam id ut temporibus soluta tempora itaque ab voluptatem porro nemo alias aliquam numquam. Nam veritatis enim inventore nesciunt amet exercitationem laudantium illum veniam quas, ad fugit esse neque voluptas obcaecati accusamus porro adipisci explicabo alias magnam, nisi expedita tenetur a quaerat. Ipsam dolorem numquam eveniet asperiores perspiciatis modi recusandae voluptas officia dolore tenetur. Earum temporibus magni quos sit. At voluptate beatae porro perferendis ut inventore necessitatibus. Asperiores, necessitatibus fuga dolor, nemo, sunt nihil debitis quam placeat soluta illo ut pariatur esse aspernatur provident ex vero! Quis ducimus corporis adipisci quibusdam minus libero expedita nesciunt aperiam? Dolor amet accusantium est veniam sunt maiores, minus nobis in unde fugit, tenetur quae similique totam explicabo ducimus voluptatum cupiditate saepe quisquam nulla quos, harum illum! Veniam possimus, tempore dolore cumque aliquam sapiente suscipit ab architecto ducimus est, optio repellat fugit incidunt. Voluptates quaerat itaque ullam? Ratione iusto repudiandae nulla, officiis exercitationem sequi vitae unde ex, quidem asperiores obcaecati modi aut expedita eius nemo eos deleniti corporis error illum consectetur. Consequatur, laudantium dicta adipisci molestias animi cupiditate eos, a tempore, repellendus libero veritatis rerum facilis error amet. Dignissimos soluta dolore magnam perspiciatis cum iste, fuga doloremque labore vitae reprehenderit fugit! Maxime reprehenderit, ipsam molestiae et eaque voluptates officiis fuga maiores magni at deleniti aliquam saepe repellat aspernatur dolor impedit suscipit provident quam numquam sequi dolore neque possimus obcaecati. Aut, vel amet? Ipsum, nam consequuntur. Numquam recusandae deleniti amet natus ratione excepturi delectus dolorum. Quam sequi quaerat repudiandae amet assumenda molestias corrupti ullam! Asperiores nesciunt, molestias est voluptatem nisi sequi laudantium a ad dignissimos! Quod veritatis, impedit eveniet voluptas omnis cum debitis, culpa quo odio eaque eum, reprehenderit provident quaerat enim optio fugit amet consectetur repellendus nam! Recusandae in laborum adipisci nisi voluptatum eius officia. ",
    },
    {
      id: 4,
      title: "Lyrics Title 4",
      artist: "Artist Name 4",
      description: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora reiciendis natus a nihil, suscipit aperiam optio voluptate sapiente, eligendi quasi placeat recusandae laborum, repudiandae cum? Ipsa provident quae praesentium dolorum recusandae, sunt sint, laboriosam numquam porro temporibus similique modi vel omnis facilis cupiditate ex magni quasi dignissimos rem quisquam nobis labore pariatur cumque? Id odit temporibus esse incidunt harum omnis sunt delectus doloremque corrupti obcaecati autem molestiae quibusdam et totam, voluptate explicabo molestias, repellat magnam libero aliquid dolorem a quaerat. Facilis quo aliquam ducimus corporis vitae, ipsam perferendis, quae quas inventore alias voluptatum possimus eligendi commodi incidunt odio iste consequatur autem? Aliquam, eaque eos soluta dolorum praesentium temporibus porro consequuntur repudiandae tempore fugit labore cumque blanditiis ducimus est quo distinctio sed rem magni tenetur neque veritatis laborum. Magni consectetur veniam quaerat necessitatibus! Architecto, non! ",
    },
  ];
  const handleOpenModal = (lyrics) => {
    setCurrentLyrics(lyrics);
    setOpenModal(true);
  };

  return (
    <section id="lyrics" className="lyrics-section">
      <div className="container">
        <h2>Uploaded Lyrics</h2>
        <div className="lyrics-grid">
          {lyricsList.map((item) => {
            const [hoverRef, isHovered] = useHover();

            return (
              <div
                key={item.id}
                ref={hoverRef}
                className="lyrics-item"
                style={{
                  transform: isHovered ? "scale(1.03)" : "scale(1)",
                  boxShadow: isHovered ? "0 8px 15px rgba(0,0,0,0.2)" : "none",
                  transition: "all 0.3s ease",  
                }}
              >
                <div className="lyrics-content">
                  <h3>{item.title}</h3>
                  <p>{item.artist}</p>
                  <p>{item.description.split(" ").slice(0, 15).join(" ")}...</p>
                  <button
                    className={`cta ${isHovered ? "blink" : ""}`} // add blinking class
                    onClick={() => handleOpenModal(item)}
                  >
                    Read More
                    {isHovered && <span className="tap-icon">👇</span>} {/* tap icon */}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="btsecbtm">
          <Link to="/Lyrics" className="view-all">
            View All
          </Link>
        </div>
      </div>
          
      <Model
        open={openModal}
        onClose={() => setOpenModal(false)}
        title={`${currentLyrics.title} — ${currentLyrics.artist}`}
        footer={
          <button className="cta" onClick={() => setOpenModal(false)}>
            Close
          </button>
        }
      >
        <div className="mb-4">
          <p className="text-white leading-relaxed tracking-wide">
            {currentLyrics.description}
          </p>
        </div>
      </Model>
    </section>
  );
};

export default Lyricssec;

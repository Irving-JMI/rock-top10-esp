const songs = [
  {
    number: 10,
    title: "A un minuto de ti",
    artist: "Duncan Dhu",
    img: "Aunminuto.jpg",
    audio: "https://archive.org/download/persiana-americana_202510/A%20un%20minuto%20de%20ti.mp3",
    info: "Publicada en 1991 dentro del álbum 'Supernova', esta canción muestra la faceta más melódica y nostálgica de Duncan Dhu.",
    dato: "Fue uno de los mayores éxitos del grupo y consolidó a Mikel Erentxun como una de las voces más representativas del pop-rock español."
  },
  {
    number: 9,
    title: "En Algún Lugar",
    artist: "Duncan Dhu",
    img: "Duncandhu.jpg",
    audio: "https://archive.org/download/persiana-americana_202510/Duncan%20Dhu%20-%20En%20Algun%20Lugar.mp3",
    info: "Lanzada en 1987 como parte del disco 'El Grito del Tiempo'. Es una de las canciones más icónicas del grupo.",
    dato: "El tema fue compuesto por Diego Vasallo y Mikel Erentxun y se convirtió en un himno generacional en España."
  },
  {
    number: 8,
    title: "Devuélveme a mi Chica",
    artist: "Hombres G",
    img: "Chica.jpg",
    audio: "https://archive.org/download/persiana-americana_202510/Devu%C3%A9lveme%20a%20mi%20chica.mp3",
    info: "Lanzada en 1985 en el primer álbum de Hombres G, es una mezcla entre humor juvenil y rebeldía pop-rock.",
    dato: "En Latinoamérica la canción fue apodada 'Sufre mamón', una frase que se volvió parte de la cultura popular."
  },
  {
    number: 7,
    title: "Afuera",
    artist: "Caifanes",
    img: "Afuera.jpg",
    audio: "https://archive.org/download/persiana-americana_202510/Caifanes%20-%20Afuera.mp3",
    info: "Incluida en el álbum 'El nervio del volcán' (1994), es una de las canciones más poderosas del rock mexicano.",
    dato: "Fue la última gran producción de Caifanes antes de su separación en los 90; es considerada un himno espiritual del rock latino."
  },
  {
    number: 6,
    title: "Manía Cardiaca",
    artist: "Enjambre",
    img: "Mania.jpg",
    audio: "https://archive.org/download/persiana-americana_202510/Man%C3%ADa%20Cardiaca.mp3",
    info: "Tema lanzado en 2014 dentro del álbum 'Proaño'. Combina rock alternativo con letras introspectivas.",
    dato: "El videoclip oficial fue grabado en blanco y negro para reflejar el tono melancólico de la canción."
  },
  {
    number: 5,
    title: "Todo Cuenta",
    artist: "DLD",
    img: "Todocuenta.jpg",
    audio: "https://archive.org/download/persiana-americana_202510/DLD%20-%20Todo%20Cuenta.mp3",
    info: "Canción lanzada en 2012 en el álbum 'Primario'. Se destaca por su sonido alternativo y emocional.",
    dato: "DLD fue nominado al Grammy Latino por su trabajo en este disco, consolidando su éxito en México."
  },
  {
    number: 4,
    title: "Lucha de Gigantes",
    artist: "Nacha Pop",
    img: "Pop.jpg",
    audio: "https://archive.org/download/persiana-americana_202510/Lucha%20de%20Gigantes-%20Nacha%20Pop.mp3",
    info: "Publicada en 1987, compuesta por Antonio Vega. La canción aborda la fragilidad humana y el miedo interior.",
    dato: "Fue parte de la banda sonora de la película 'Amores Perros' (2000), lo que revivió su popularidad."
  },
  {
    number: 3,
    title: "Lobo Hombre en París",
    artist: "La Unión",
    img: "Lobo.jpg",
    audio: "https://archive.org/download/persiana-americana_202510/LA%20UNI%C3%93N%20-%20Lobo%20Hombre%20en%20Par%C3%ADs.mp3",
    info: "Inspirada en un cuento de Boris Vian, fue lanzada en 1984 como parte del álbum 'Mil siluetas'.",
    dato: "Es considerada una de las canciones más exitosas del pop-rock español, con más de un millón de copias vendidas."
  },
  {
    number: 2,
    title: "Persiana Americana",
    artist: "Soda Stereo",
    img: "Persiana.jpg",
    audio: "https://archive.org/download/persiana-americana_202510/Persiana%20Americana.mp3",
    info: "Uno de los mayores éxitos de Soda Stereo, lanzada en 1986 en su álbum 'Signos'.",
    dato: "La letra fue coescrita por Gustavo Cerati y un fan argentino que ganó un concurso radial con su propuesta."
  },
  {
    number: "MH",
    title: "Kumbala",
    artist: "Maldita Vecindad",
    img: "Kumbala.jpg",
    audio: "https://archive.org/download/persiana-americana_202510/Maldita%20Vecindad%20Y%20Los%20Hijos%20Del%205to.%20Patio%20-%20Kumbala.mp3",
    info: "Fusión de ska, rock y ritmos latinos, lanzada en 1989 en su disco debut.",
    dato: "Su letra está inspirada en los antiguos salones de baile del barrio bravo de Tepito, en la Ciudad de México."
  },
  {
    number: 1,
    title: "La Muralla Verde",
    artist: "Enanitos Verdes",
    img: "Muralla.jpg",
    audio: "https://archive.org/download/persiana-americana_202510/Los%20Enanitos%20Verdes%20-%20La%20Muralla%20Verde.mp3",
    info: "Lanzada en 1986, fue parte del álbum 'Contrarreloj', producido por Andrés Calamaro.",
    dato: "Se convirtió en una de las canciones más reconocidas del rock argentino, con múltiples versiones en otros idiomas. Tambien es mi cancion Favorita"
  }
];

// Emojis para cada número
const numberEmojis = {
  1: "🥇",
  2: "🥈", 
  3: "🥉",
  4: "4️⃣",
  5: "5️⃣",
  6: "6️⃣",
  7: "7️⃣",
  8: "8️⃣",
  9: "9️⃣",
  10: "🔟",
  "MH": "🏆"
};

document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('list');
  let currentIndex = 0;
  let currentAudio = null;

  const navigation = document.createElement('div');
  navigation.className = 'navigation';
  navigation.innerHTML = `
    <button class="nav-btn" id="prev-btn">← Anterior</button>
    <button class="nav-btn" id="next-btn">Siguiente →</button>
  `;
  list.appendChild(navigation);

  const songContainer = document.createElement('div');
  songContainer.className = 'song active';
  list.appendChild(songContainer);

  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  function showSong(index) {
    const song = songs[index];
    const emoji = numberEmojis[song.number];
    
    songContainer.innerHTML = `
      <div class="song-number">
        <span class="number-emoji">${emoji}</span>
        ${song.number === "MH" ? "Mención Honorífica" : `#${song.number}`}
      </div>
      <div class="song-content">
        <h2>${song.title}</h2>
        <h3>${song.artist}</h3>
        <img src="${song.img}" alt="${song.title}" onerror="this.src='https://via.placeholder.com/300x300/181818/1db954?text=🎵'">
        
        <div class="custom-player">
          <div class="player-controls">
            <button class="prev-track-btn" ${index === 0 ? 'disabled' : ''}>⏮</button>
            <button class="play-btn">▶</button>
            <button class="next-track-btn" ${index === songs.length - 1 ? 'disabled' : ''}>⏭</button>
          </div>
          <div class="progress-container">
            <span class="current-time">0:00</span>
            <div class="progress-bar">
              <div class="progress-fill"></div>
            </div>
            <span class="duration">0:00</span>
          </div>
          <audio id="audio-element">
            <source src="${song.audio}" type="audio/mpeg">
            Tu navegador no soporta el elemento audio.
          </audio>
        </div>
        
        <div class="buttons">
          <button class="btn-info">ℹ️ Info</button>
          <button class="btn-dato">💡 Dato Curioso</button>
        </div>
        <div class="info-text">${song.info}</div>
        <div class="dato-text">${song.dato}</div>
      </div>
    `;

    updateNavigationButtons(index);
    setupAudioPlayer();

    songContainer.querySelector('.btn-info').addEventListener('click', (e) => {
      e.stopPropagation();
      songContainer.querySelector('.info-text').classList.toggle('visible');
    });
    
    songContainer.querySelector('.btn-dato').addEventListener('click', (e) => {
      e.stopPropagation();
      songContainer.querySelector('.dato-text').classList.toggle('visible');
    });

    songContainer.querySelector('.song-number').addEventListener('click', () => {
      const content = songContainer.querySelector('.song-content');
      content.classList.toggle('show');
    });

    songContainer.style.opacity = '0';
    setTimeout(() => songContainer.style.opacity = '1', 50);
  }

  function updateNavigationButtons(index) {
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === songs.length - 1;
  }

  function setupAudioPlayer() {
    const audio = songContainer.querySelector('#audio-element');
    const playBtn = songContainer.querySelector('.play-btn');
    const prevTrackBtn = songContainer.querySelector('.prev-track-btn');
    const nextTrackBtn = songContainer.querySelector('.next-track-btn');
    const progressBar = songContainer.querySelector('.progress-bar');
    const progressFill = songContainer.querySelector('.progress-fill');
    const currentTime = songContainer.querySelector('.current-time');
    const duration = songContainer.querySelector('.duration');

    let isPlaying = false;

    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }
    currentAudio = audio;

    audio.addEventListener('loadedmetadata', () => {
      duration.textContent = formatTime(audio.duration);
    });

    playBtn.addEventListener('click', () => {
      if (isPlaying) {
        audio.pause();
        playBtn.innerHTML = '▶';
      } else {
        audio.play().catch(e => console.log('Error al reproducir:', e));
        playBtn.innerHTML = '⏸';
      }
      isPlaying = !isPlaying;
    });

    prevTrackBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        showSong(currentIndex);
      }
    });

    nextTrackBtn.addEventListener('click', () => {
      if (currentIndex < songs.length - 1) {
        currentIndex++;
        showSong(currentIndex);
      }
    });

    progressBar.addEventListener('click', (e) => {
      const rect = progressBar.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      audio.currentTime = percent * audio.duration;
    });

    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = `${percent}%`;
        currentTime.textContent = formatTime(audio.currentTime);
      }
    });

    audio.addEventListener('ended', () => {
      isPlaying = false;
      playBtn.innerHTML = '▶';
      progressFill.style.width = '0%';
      currentTime.textContent = '0:00';
      if (currentIndex < songs.length - 1) {
        setTimeout(() => {
          currentIndex++;
          showSong(currentIndex);
        }, 1000);
      }
    });
  }

  function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      showSong(currentIndex);
    }
  });

  nextBtn.addEventListener('click', () => {
    if (currentIndex < songs.length - 1) {
      currentIndex++;
      showSong(currentIndex);
    }
  });

  showSong(currentIndex);
});

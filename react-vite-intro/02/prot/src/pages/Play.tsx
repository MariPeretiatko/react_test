import { useNavigate } from 'react-router-dom';
import styles from './Play.module.scss';

const Play = () => {
  const navigate = useNavigate();
  
  const gameModes = [
    {
      id: 'solo',
      title: 'Solo Mode',
      description: 'Play against AI',
      icon: '🎮',
      gradient: 'blue',
      route: '/game/solo'
    },
    {
      id: 'multiplayer',
      title: 'Multiplayer',
      description: 'Play against friends online',
      icon: '👥',
      gradient: 'purple',
      route: '/game/multiplayer'
    },
    {
      id: 'tournament',
      title: 'Tournament',
      description: 'Compete in brackets',
      icon: '🏆',
      gradient: 'yellow',
      route: '/game/tournament'
    },
    {
      id: 'custom',
      title: 'Custom Game',
      description: 'Create your own rules',
      icon: '⚙️',
      gradient: 'green',
      route: '/game/custom'
    }
  ];

  const handleGameSelect = (route: string) => {
    alert(`${route} - Coming soon!`);
  };

  return (
    <div className={styles.play}>
      <div className={styles.grid}>
        {gameModes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => handleGameSelect(mode.route)}
            className={`${styles.card} ${styles[mode.gradient]}`}
          >
            <div className={styles.icon}>{mode.icon}</div>
            <h2 className={styles.title}>{mode.title}</h2>
            <p className={styles.description}>{mode.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Play;
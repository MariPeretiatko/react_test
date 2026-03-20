import { useState } from 'react';
import styles from './TetraChannel.module.scss';

interface ChannelItem {
  id: number;
  title: string;
  description: string;
  viewers: number;
  thumbnail: string;
}

const TetraChannel = () => {
  const [channels] = useState<ChannelItem[]>([
    {
      id: 1,
      title: "Pro League Finals",
      description: "Watch top players compete in the ultimate Tetris championship",
      viewers: 1234,
      thumbnail: "🎮"
    },
    {
      id: 2,
      title: "Speedrun Showcase",
      description: "World record attempts and speedrunning strategies",
      viewers: 567,
      thumbnail: "⚡"
    },
    {
      id: 3,
      title: "Community Highlights",
      description: "Best moments from the Tetra community this week",
      viewers: 890,
      thumbnail: "🌟"
    }
  ]);

  return (
    <div className={styles.channel}>
      <div className={styles.header}>
        <h1 className={styles.title}>Tetra Channel</h1>
        <p className={styles.subtitle}>Watch live streams and highlights from the Tetra community</p>
      </div>
      
      <div className={styles.list}>
        {channels.map((channel) => (
          <div key={channel.id} className={styles.item}>
            <div className={styles.thumbnail}>{channel.thumbnail}</div>
            <div className={styles.content}>
              <div className={styles.itemHeader}>
                <h2 className={styles.itemTitle}>{channel.title}</h2>
                <span className={styles.liveBadge}>LIVE</span>
              </div>
              <p className={styles.itemDescription}>{channel.description}</p>
              <div className={styles.viewers}>👁️ {channel.viewers.toLocaleString()} viewers</div>
            </div>
            <button className={styles.watchButton}>Watch</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TetraChannel;
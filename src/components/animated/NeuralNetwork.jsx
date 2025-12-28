import { useEffect, useRef } from 'react';
import anime from 'animejs';
import styles from './NeuralNetwork.module.css';

export function NeuralNetwork() {
  const svgRef = useRef(null);
  const animationRef = useRef(null);

  const layers = [
    { nodes: 4, x: 80 },
    { nodes: 6, x: 200 },
    { nodes: 8, x: 320 },
    { nodes: 6, x: 440 },
    { nodes: 3, x: 560 }
  ];

  const getNodeY = (layerNodes, nodeIndex, height = 300) => {
    const spacing = height / (layerNodes + 1);
    return spacing * (nodeIndex + 1);
  };

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // Animate nodes pulsing
    anime({
      targets: svg.querySelectorAll('.nn-node'),
      scale: [1, 1.3, 1],
      opacity: [0.6, 1, 0.6],
      duration: 2000,
      delay: anime.stagger(100, { from: 'first' }),
      easing: 'easeInOutSine',
      loop: true
    });

    // Animate connections with data flow effect
    anime({
      targets: svg.querySelectorAll('.nn-connection'),
      strokeDashoffset: [anime.setDashoffset, 0],
      opacity: [0.1, 0.6, 0.1],
      duration: 3000,
      delay: anime.stagger(50),
      easing: 'easeInOutSine',
      loop: true
    });

    // Animate data points traveling through network
    const dataPoints = svg.querySelectorAll('.nn-data');
    dataPoints.forEach((point, i) => {
      anime({
        targets: point,
        translateX: [0, 480],
        opacity: [0, 1, 1, 0],
        scale: [0.5, 1, 1, 0.5],
        duration: 4000,
        delay: i * 800,
        easing: 'easeInOutQuad',
        loop: true
      });
    });

    return () => {
      anime.remove(svg.querySelectorAll('.nn-node, .nn-connection, .nn-data'));
    };
  }, []);

  const renderConnections = () => {
    const connections = [];
    for (let l = 0; l < layers.length - 1; l++) {
      const currentLayer = layers[l];
      const nextLayer = layers[l + 1];

      for (let i = 0; i < currentLayer.nodes; i++) {
        for (let j = 0; j < nextLayer.nodes; j++) {
          const x1 = currentLayer.x;
          const y1 = getNodeY(currentLayer.nodes, i);
          const x2 = nextLayer.x;
          const y2 = getNodeY(nextLayer.nodes, j);

          connections.push(
            <line
              key={`${l}-${i}-${j}`}
              className="nn-connection"
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="url(#connectionGradient)"
              strokeWidth="1"
              strokeDasharray="5,5"
              opacity="0.3"
            />
          );
        }
      }
    }
    return connections;
  };

  const renderNodes = () => {
    const nodes = [];
    layers.forEach((layer, l) => {
      for (let i = 0; i < layer.nodes; i++) {
        const isInput = l === 0;
        const isOutput = l === layers.length - 1;
        nodes.push(
          <circle
            key={`node-${l}-${i}`}
            className="nn-node"
            cx={layer.x}
            cy={getNodeY(layer.nodes, i)}
            r={isInput || isOutput ? 10 : 8}
            fill={isOutput ? 'url(#outputGradient)' : 'url(#nodeGradient)'}
            opacity="0.8"
          />
        );
      }
    });
    return nodes;
  };

  return (
    <div className={styles.container}>
      <svg
        ref={svgRef}
        viewBox="0 0 640 300"
        className={styles.svg}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a31aff" />
            <stop offset="100%" stopColor="#0066e6" />
          </linearGradient>
          <linearGradient id="outputGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a31aff" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0066e6" stopOpacity="0.5" />
          </linearGradient>
          <radialGradient id="dataGradient">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#a31aff" />
          </radialGradient>
        </defs>

        {renderConnections()}
        {renderNodes()}

        {/* Data points traveling through network */}
        {[0, 1, 2, 3].map((i) => (
          <circle
            key={`data-${i}`}
            className="nn-data"
            cx={80}
            cy={getNodeY(4, i)}
            r="4"
            fill="url(#dataGradient)"
            opacity="0"
          />
        ))}
      </svg>

      <div className={styles.labels}>
        <span>Input</span>
        <span>Hidden Layers</span>
        <span>Output</span>
      </div>
    </div>
  );
}

export default NeuralNetwork;

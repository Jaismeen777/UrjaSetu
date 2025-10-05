export const formatDate = (timestamp) => {
  return new Date(timestamp).toLocaleString();
};

export const formatEnergy = (energy) => `${energy} kWh`;

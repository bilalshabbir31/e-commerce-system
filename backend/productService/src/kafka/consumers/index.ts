import logger from "../../config/logger";
import { orderCreationConsumer } from "./orderEvent";

const startAllConsumers = async () => {
  try {
    await orderCreationConsumer();
    logger.info('All Kafka consumers are running');

  } catch (error) {
    logger.error(`error starting consumers, ${error}`)
  }

};

export default startAllConsumers
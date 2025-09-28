import { Consumer, Kafka, Producer } from 'kafkajs'

const kafka = new Kafka({
  clientId: 'e-commerce-system',
  brokers: ['kafka1:9092'],
})

export const createProducer = (): Producer => kafka.producer();
export const createConsumer = (groupId: string): Consumer => kafka.consumer({ groupId });
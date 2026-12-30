const { createClient } =require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-10455.crce281.ap-south-1-3.ec2.cloud.redislabs.com',
        port: 10455
    }
});
redisClient.on('error', (err) => {
    console.error('Redis Client Error:', err.message);
});
module.exports =redisClient;

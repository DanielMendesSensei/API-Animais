const jwtConfig = {
  secret: process.env.JWT_SECRET,
  expriresIn: "7d",
};

export default jwtConfig;

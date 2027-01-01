// "<" is escaped to make the output safe inside of a <script> tag
module.exports = (value) => JSON.stringify(value).replace(/</g, '\\u003c')

const fs = require('fs');
const pdf = require('pdf-parse');
const parse = typeof pdf === 'function' ? pdf : (pdf.default || pdf.parse);

let dataBuffer = fs.readFileSync(process.argv[2]);

parse(dataBuffer).then(function(data) {
    console.log(data.text);
}).catch(function(err) {
    console.error(err);
});

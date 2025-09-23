//npm i mailgun
const mailgun = require('mailgun')
const mg = mailgun('apikey')

//sendText(sender, recipients, subject, text, [servername=''], [options={}], [callback(err)])
exports.text = sendText('sender@example.com',
         ['recipient1@example.com', 'http://example.com/recipient2'],
         'Behold the wonderous power of email!',
         {'X-Campaign-Id': 'something'},
         function(err) { err && console.log(err) });


//sendRaw(sender, recipients, rawBody, [servername], [callback(err)])         
exports.raw = sendRaw('sender@example.com',
        ['recipient1@example.com', 'http://example.com/recipient2'],
        'From: sender@example.com' +
          '\nTo: ' + 'recipient1@example.com, http://example.com/recipient2' +
          '\nContent-Type: text/html; charset=utf-8' +
          '\nSubject: I Love Email' +
          '\n\nBecause it\'s just so awesome',
        function(err) { err && console.log(err) });

exports.text2 = mg.sendText('example@example.com', ['Recipient 1 <rec1@example.com>', 'rec2@example.com'],
            'This is the subject',
            'This is the text',
            'noreply@example.com', {},
            function(err) {
                if (err) console.log('Oh noes: ' + err);
                else     console.log('Success');
            });
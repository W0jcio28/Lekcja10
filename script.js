$(document).ready(function () {
	$('#kwadrat').css('position', 'relative')
	$('#pok').click(function () {
		$('#div, #img, #p, #kwadrat').show()
	})
	$('#ukr').click(function () {
		$('#div, #img, #p, #kwadrat').hide()
	})
	$('#tog').click(function () {
		$('#div, #img, #p, #kwadrat').toggle()
	})
	$('#fi').click(function () {
		$('#img').fadeIn(3000)
	})
	$('#fo').click(function () {
		$('#img').fadeOut(3000)
	})
	$('#Sd').click(function () {
		$('#p').slideDown()
	})
	$('#Su').click(function () {
		$('#p').slideUp()
	})
	$('#Animacja').click(function () {
		$('#kwadrat').animate(
			{
				left: '250px',
				width: '200',
			},
			2000
		)
		$('#kwadrat').css({
			height: '200px',
			background: 'black',
		})
	})
})

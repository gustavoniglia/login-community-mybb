describe('Teste de login MyBB', () => {

  it('✅ Deve entrar com conta fake', () => {

    cy.visit('https://community.mybb.com')

    cy.get('a[href*="member.php?action=login"]', { timeout: 10000 }).click()

    cy.get('input[name="username"]').type('seuusuariofake');
    cy.get('input[name="password"]').type('1234567890fake');
     cy.get('input[name="submit"]').first().click()




    cy.contains('User CP').should('be.visible')

  })

    it('❌ Você não pode entrar com essa conta nesse site', () => {

      cy.visit('https://community.mybb.com')
      
     cy.get('a[href*="member.php?action=login"]', { timeout: 10000 }).click()

     cy.get('input[name="username"]').type('seuusuariofake');
     cy.get('input[name="password"]').type('senhaincorreta');
     cy.get('input[name="submit"]').first().click()

     cy.contains('you have entered an ivalid username/password combination').should('be.visible')

      

    })
    it('Deve falhar no login com usuário errado', () => {

      cy.visit('https://community.mybb.com')

    cy.get('a[href*="member.php?action=login"]', { timeout: 10000 }).click()

    cy.get('input[name="username"]').type('seuusuariofake');
    cy.get('input[name="password"]').type('1234567890fake');
    cy.get('input[name="submit"]').first().click()

    cy.contains('User CP').should('be.visible')
    })
  })


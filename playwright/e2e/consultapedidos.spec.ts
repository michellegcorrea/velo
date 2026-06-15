import test, { expect } from "@playwright/test";
/// AAA - Arrange, Act, Assert
/// Arrange - Configurar o teste
/// Act - Executar o teste
/// Assert - Verificar o resultado


test('Consultar um pedido aprovado', async ({ page }) => {
    //ARRANGE
    await page.goto('http://localhost:5174/');

    await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint');
    await expect(page.getByRole('link', { name: 'Consultar Pedido' })).toBeVisible();
    //ACT
    await expect(page.getByTestId('header-nav')).toContainText('Consultar Pedido');
    await page.getByRole('link', { name: 'Consultar Pedido' }).click();
    await expect(page.getByRole('heading', { name: 'Consultar Pedido' })).toBeVisible();
    await expect(page.getByRole('heading')).toContainText('Consultar Pedido');
    await page.getByTestId('search-order-id').click();
    await page.getByTestId('search-order-id').fill('VLO-RT2TGM');
    await page.getByTestId('search-order-button').click();
    //ASSERT
    await expect(page.getByTestId('order-result-id')).toBeVisible();
    await expect(page.getByTestId('order-result-id')).toContainText('VLO-RT2TGM');
    await expect(page.getByTestId('order-result-status')).toBeVisible();
    await expect(page.getByTestId('order-result-status')).toContainText('APROVADO');

});

test('Consultar um pedido recusado', async ({ page }) => {
    await page.goto('http://localhost:5174/');
    await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint');
    await expect(page.getByRole('link', { name: 'Consultar Pedido' })).toBeVisible();
    await expect(page.getByTestId('header-nav')).toContainText('Consultar Pedido');
    await page.getByRole('link', { name: 'Consultar Pedido' }).click();
    await expect(page.getByRole('heading', { name: 'Consultar Pedido' })).toBeVisible();
    await expect(page.getByRole('heading')).toContainText('Consultar Pedido');
    await page.getByTestId('search-order-id').click();
    await page.getByTestId('search-order-id').fill('VLO-QNTUME');
    await page.getByTestId('search-order-button').click();
    await expect(page.getByTestId('order-result-id')).toBeVisible();
    await expect(page.getByTestId('order-result-id')).toContainText('VLO-QNTUME');
    await expect(page.getByTestId('order-result-status')).toBeVisible();
    await expect(page.getByTestId('order-result-status')).toContainText('RECUSADO');

});

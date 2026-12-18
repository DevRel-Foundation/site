<svelte:head>
	<title>What is Developer Relations | About | Developer Relations Foundation</title>
</svelte:head>

<div class="container">
	<section class="section">
		<h1>What is Developer Relations?</h1>

		<p>
			<strong>Developer Relations</strong> is the practice of building and nurturing relationships with external and internal teams through community engagement, technical support, education, and advocacy to enable the successful adoption of an organization’s developer products and drive business value.
		</p>


    <div class="u-grid u-grid-auto-fit-sm pillars-grid">
      <div class="pillar-circle">Advocacy</div>
      <div class="pillar-circle">Community engagement</div>
      <div class="pillar-circle">Education</div>
      <div class="pillar-circle">Technical support</div>
    </div>




	<p>
		Definitions on this page are a synthesis of the collective knowledge and experiences of the Developer Relations community.
	</p>
  </section>
</div>

<style>
  .container {
    margin-bottom: var(--space-l);
  }




  p {
	font-size: var(--step-0);
	margin-bottom: var(--space-s);
  }

  .pillars-grid {
    margin-block: var(--space-m);
  }

  .pillar-circle {
    background-color: var(--color-background-secondary-1);
    border: 2px solid var(--color-accent-green);
    color: var(--color-text);
    border-radius: 50%;
    width: 140px;
    height: 140px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    font-weight: 600;
    padding: var(--space-xs);
    font-size: var(--step--1);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    cursor: default;
  }

  .pillar-circle:hover {
    box-shadow: 0 0 20px rgba(115, 207, 181, 0.6), 0 12px 30px rgba(0, 0, 0, 0.3);
    border-color: var(--color-forest);
    transform: translateY(-6px);
  }


</style>
